import { supabase } from './supabase.js';

const USERNAME_REGEX = /^[A-Za-z0-9]+$/;

export function emailFromUsername(username) {
  return `${username}@despedida.local`;
}

export async function signInWithUsername(username, password) {
  if (!USERNAME_REGEX.test(username)) {
    throw new Error('Usuario o contraseña incorrectos.');
  }

  const email = emailFromUsername(username);

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Error genérico: no revelamos si el usuario existe o no
    throw new Error('Usuario o contraseña incorrectos.');
  }

  return data.session;
}

export async function signOut() {
  await supabase.auth.signOut();
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session ?? null;
}

export async function getRol() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) {
    console.error('getRol error:', error);
    return null;
  }
  return data?.role ?? null;
}

export async function getDestinatarioActual() {
  const { data, error } = await supabase
    .from('destinatarios')
    .select('id, username, nombre_real')
    .maybeSingle();

  if (error || !data) return null;
  return data;
}