import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export type StatusDonasi = 'pending' | 'diproses' | 'disalurkan' | 'ditolak';

export interface Donasi {
  id: string;
  nama: string;
  kategori: string;
  nominal: number;
  buktiFoto?: string;
  tanggal: string;
  status: StatusDonasi;
  programId?: string;
  catatanAdmin?: string;
  tanggalUpdate?: string;
  penyaluranKe?: string;
}

export interface Program {
  id: string;
  judul: string;
  deskripsi: string;
  target: number;
  terkumpul: number;
  kategori: string;
  icon: string;
  tanggalMulai: string;
  tanggalSelesai: string;
}

const SUPABASE_URL = 'https://kaajcwzaonfdbawvucol.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImthYWpjd3phb25mZGJhd3Z1Y29sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NzExODIsImV4cCI6MjA5MzQ0NzE4Mn0.PyPuJsA1f7VN7mb7vAmHyfVcnVcFs6ugH8gjXBE3F6M';

@Injectable({ providedIn: 'root' })
export class DonasiService {
  private supabase: SupabaseClient;

  private readonly DONASI_CACHE_KEY = 'infaqu_donasi_cache';
  private readonly PROGRAM_CACHE_KEY = 'infaqu_program_cache';

  private donasiSubject = new BehaviorSubject<Donasi[]>(this.getCachedDonasi());
  private programSubject = new BehaviorSubject<Program[]>(this.getCachedPrograms());

  constructor() {
    this.supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    });

    this.loadDonasi();
    this.loadPrograms();

  }

  private getCachedDonasi(): Donasi[] {
    try {
      const cached = localStorage.getItem(this.DONASI_CACHE_KEY);
      return cached ? JSON.parse(cached) : [];
    } catch {
      localStorage.removeItem(this.DONASI_CACHE_KEY);
      return [];
    }
  }

  private setCachedDonasi(data: Donasi[]) {
    try {
      const lightweightData = data.map(d => ({
        id: d.id,
        nama: d.nama,
        kategori: d.kategori,
        nominal: Number(d.nominal) || 0,
        tanggal: d.tanggal,
        status: d.status,
        programId: d.programId || null,
        catatanAdmin: d.catatanAdmin || null,
        tanggalUpdate: d.tanggalUpdate || null,
        penyaluranKe: d.penyaluranKe || null,

        // Jangan simpan bukti foto ke cache.
        // Kalau bukti foto base64 ikut disimpan, localStorage bisa penuh.
        buktiFoto: ''
      }));

      localStorage.setItem(this.DONASI_CACHE_KEY, JSON.stringify(lightweightData));
    } catch (error) {
      console.warn('Gagal menyimpan cache donasi:', error);
      localStorage.removeItem(this.DONASI_CACHE_KEY);
    }
  }

  private getCachedPrograms(): Program[] {
    try {
      const cached = localStorage.getItem(this.PROGRAM_CACHE_KEY);
      return cached ? JSON.parse(cached) : [];
    } catch {
      localStorage.removeItem(this.PROGRAM_CACHE_KEY);
      return [];
    }
  }

  private setCachedPrograms(data: Program[]) {
    try {
      localStorage.setItem(this.PROGRAM_CACHE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn('Gagal menyimpan cache program:', error);
      localStorage.removeItem(this.PROGRAM_CACHE_KEY);
    }
  }

  private async loadDonasi() {
    const { data, error } = await this.supabase
      .from('donasi')
      .select('*')
      .order('tanggal', { ascending: false });

    if (error) {
      console.error('Gagal mengambil data donasi:', error);
      return;
    }

    if (data) {
      const mapped = data.map(d => this.mapDonasi(d));
      this.donasiSubject.next(mapped);
      this.setCachedDonasi(mapped);
    }
  }

  private async loadPrograms() {
    const { data, error } = await this.supabase
      .from('programs')
      .select('*');

    if (error) {
      console.error('Gagal mengambil data program:', error);
      return;
    }

    if (data) {
      const mapped = data.map(p => this.mapProgram(p));
      this.programSubject.next(mapped);
      this.setCachedPrograms(mapped);
    }
  }

  private subscribeRealtime() {
    this.supabase
      .channel('donasi-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donasi' }, () => {
        this.loadDonasi();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'programs' }, () => {
        this.loadPrograms();
      })
      .subscribe();
  }

  private mapDonasi(d: any): Donasi {
    return {
      id: d.id?.toString(),
      nama: d.nama || 'Anonim',
      kategori: d.kategori || 'Infaq Umum',
      nominal: Number(d.nominal) || 0,
      buktiFoto: d.bukti_foto || '',
      tanggal: d.tanggal,
      status: d.status || 'pending',
      programId: d.program_id,
      catatanAdmin: d.catatan_admin,
      tanggalUpdate: d.tanggal_update,
      penyaluranKe: d.penyaluran_ke,
    };
  }

  private mapProgram(p: any): Program {
    return {
      id: p.id,
      judul: p.judul,
      deskripsi: p.deskripsi,
      target: Number(p.target) || 0,
      terkumpul: Number(p.terkumpul) || 0,
      kategori: p.kategori,
      icon: p.icon,
      tanggalMulai: p.tanggal_mulai,
      tanggalSelesai: p.tanggal_selesai,
    };
  }

  getPrograms(): Observable<Program[]> {
    return this.programSubject.asObservable();
  }

  getDonasi(): Observable<Donasi[]> {
    return this.donasiSubject.asObservable();
  }

  async refreshData() {
    await this.loadDonasi();
    await this.loadPrograms();
  }

  async tambahDonasi(donasi: Omit<Donasi, 'id' | 'tanggal' | 'status'>) {
    const { data, error } = await this.supabase
      .from('donasi')
      .insert({
        nama: donasi.nama || 'Anonim',
        kategori: donasi.kategori || 'Infaq Umum',
        nominal: Number(donasi.nominal) || 0,
        bukti_foto: donasi.buktiFoto || null,
        tanggal: new Date().toISOString(),
        status: 'pending',
        program_id: donasi.programId || null,
      })
      .select()
      .single();

    if (error) {
      console.error('Gagal menambah donasi:', error);
      throw error;
    }

    if (donasi.programId) {
      const programs = this.programSubject.value;
      const program = programs.find(p => p.id === donasi.programId);

      if (program) {
        const { error: updateProgramError } = await this.supabase
          .from('programs')
          .update({
            terkumpul: Number(program.terkumpul || 0) + Number(donasi.nominal || 0)
          })
          .eq('id', donasi.programId);

        if (updateProgramError) {
          console.error('Gagal update nominal program:', updateProgramError);
        }
      }
    }

    await this.loadDonasi();
    await this.loadPrograms();

    return data;
  }

  getStatistik(): Observable<Donasi[]> {
    return this.getDonasi();
  }

  getTotalDonasi(): Observable<number> {
    return this.getDonasi().pipe(
      map(list => list.reduce((sum, d) => sum + (Number(d.nominal) || 0), 0))
    );
  }

  getTotalDonasiByKategori(): Observable<Record<string, number>> {
    return this.getDonasi().pipe(
      map(list => list.reduce((acc: Record<string, number>, d) => {
        const kat = d.kategori || 'Lainnya';
        acc[kat] = (acc[kat] || 0) + (Number(d.nominal) || 0);
        return acc;
      }, {}))
    );
  }

  async updateStatusDonasi(
    id: string,
    status: StatusDonasi,
    opts?: { catatan?: string; penyaluranKe?: string }
  ) {
    const updateData: any = {
      status,
      tanggal_update: new Date().toISOString()
    };

    if (opts?.catatan) updateData.catatan_admin = opts.catatan;
    if (opts?.penyaluranKe) updateData.penyaluran_ke = opts.penyaluranKe;

    const { error } = await this.supabase
      .from('donasi')
      .update(updateData)
      .eq('id', id);

    if (error) {
      console.error('Gagal update status donasi:', error);
      throw error;
    }

    await this.loadDonasi();
  }

  async bulkUpdateStatus(ids: string[], status: StatusDonasi, catatanAdmin?: string) {
    for (const id of ids) {
      const { error } = await this.supabase
        .from('donasi')
        .update({
          status,
          catatan_admin: catatanAdmin || null,
          tanggal_update: new Date().toISOString()
        })
        .eq('id', id);

      if (error) {
        console.error('Gagal bulk update status:', error);
        throw error;
      }
    }

    await this.loadDonasi();
  }

  formatRupiah(nominal: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(nominal);
  }

  static statusLabel(s: StatusDonasi): string {
    const map: Record<StatusDonasi, string> = {
      pending: 'Menunggu',
      diproses: 'Diproses',
      disalurkan: 'Tersalurkan',
      ditolak: 'Ditolak',
    };

    return map[s] ?? s;
  }

  static statusColor(s: StatusDonasi): string {
    const map: Record<StatusDonasi, string> = {
      pending: 'warning',
      diproses: 'primary',
      disalurkan: 'success',
      ditolak: 'danger',
    };

    return map[s] ?? 'medium';
  }
}