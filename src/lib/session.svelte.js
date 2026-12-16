import { supabase } from './supabase.js';
import { getRol, getDestinatarioActual } from './auth.js';

export const session = $state({
  ready: false,
  user: null,
  rol: null,
  destinatario: null,
});

export async function applySession(authSession) {
  session.user = authSession?.user ?? null;

  if (!session.user) {
    session.rol = null;
    session.destinatario = null;
    return;
  }

  session.rol = await getRol();
  session.destinatario =
    session.rol === 'reader' ? await getDestinatarioActual() : null;
}

export async function loadSession() {
  const { data } = await supabase.auth.getSession();
  await applySession(data.session);
  session.ready = true;
}

export async function logout() {
  await supabase.auth.signOut();
  session.user = null;
  session.rol = null;
  session.destinatario = null;
}