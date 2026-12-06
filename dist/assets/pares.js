export async function esperarHasta(leer, mensaje, tiempoLimite = 8000) {
  const limite = performance.now() + tiempoLimite;
  while (performance.now() < limite) {
    const resultado = await leer();
    if (resultado) return resultado;
    await new Promise((resolver) => setTimeout(resolver, 100));
  }
  throw new Error(mensaje);
}

async function esperarCandidatos(par, tiempoLimite = 8000) {
  await esperarHasta(
    () => {
      if (par.signalingState === 'closed') throw new Error('La sesión se detuvo.');
      return par.iceGatheringState === 'complete';
    },
    'Chrome no terminó de reunir los candidatos ICE.',
    tiempoLimite,
  );
}

export function crearPares(configuracion) {
  const emisor = configuracion ? new RTCPeerConnection(configuracion) : new RTCPeerConnection();
  const receptor = configuracion ? new RTCPeerConnection(configuracion) : new RTCPeerConnection();

  return {
    emisor,
    receptor,
    async conectar(tiempoLimite = 8000) {
      await emisor.setLocalDescription(await emisor.createOffer());
      await esperarCandidatos(emisor, tiempoLimite);
      await receptor.setRemoteDescription(emisor.localDescription);
      await receptor.setLocalDescription(await receptor.createAnswer());
      await esperarCandidatos(receptor, tiempoLimite);
      await emisor.setRemoteDescription(receptor.localDescription);
    },
    cerrar() {
      emisor.close();
      receptor.close();
    },
  };
}
