export function clearArrestEvent(room) {
  room.arrestEvent = null;
}

export function deliverPendingArrestEvent(room, socket) {
  if (!room || room.phase !== 'result' || typeof socket?.emit !== 'function') return false;
  const event = room.arrestEvent;
  if (!event || event.roundId !== `${room.code}:${room.round}`) return false;
  socket.emit('arrestEvent', event);
  return true;
}
