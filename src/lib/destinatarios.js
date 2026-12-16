import { supabase } from './supabase.js';

export async function listarDestinatarios() {
  const { data, error } = await supabase
    .from('destinatarios')
    .select('id, username, nombre_real, activo, auth_user_id, cartas(id, titulo, estado)')
    .order('username', { ascending: true });

  if (error) {
    console.error('Error al listar destinatarios:', error);
    return [];
  }

  return (data ?? []).map((d) => ({
    ...d,
    carta: Array.isArray(d.cartas) ? d.cartas[0] ?? null : d.cartas ?? null,
  }));
}

export async function obtenerDestinatario(id) {
  const { data, error } = await supabase
    .from('destinatarios')
    .select('id, username, nombre_real, activo, auth_user_id, cartas(id, titulo, estado)')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error al obtener destinatario:', error);
    return null;
  }
  if (!data) return null;

  return {
    ...data,
    carta: Array.isArray(data.cartas) ? data.cartas[0] ?? null : data.cartas ?? null,
  };
}