export async function esperarHasta(leer, mensaje, tiempoLimite = 8000) {
  const limite = performance.now() + tiempoLimite;
  while (performance.now() < limite) {
    const resultado = await leer();
    if (resultado) return resultado;
    await new Promise((resolver) => setTimeout(resolver, 100));
  }
  throw new Error(mensaje);
}

async function esperarCandidatos(par) {
  await esperarHasta(
    () => {
      if (par.signalingState === 'closed') throw new Error('La sesión se detuvo.');
      return par.iceGatheringState === 'complete';
    },
    'Chrome no terminó de reunir los candidatos ICE.',
  );
}

export function crearPares() {
  const emisor = new RTCPeerConnection();
  const receptor = new RTCPeerConnection();

  return {
    emisor,
    receptor,
    async conectar() {
      await emisor.setLocalDescription(await emisor.createOffer());
      await esperarCandidatos(emisor);
      await receptor.setRemoteDescription(emisor.localDescription);
      await receptor.setLocalDescription(await receptor.createAnswer());
      await esperarCandidatos(receptor);
      await emisor.setRemoteDescription(receptor.localDescription);
    },
    cerrar() {
      emisor.close();
      receptor.close();
    },
  };
}
