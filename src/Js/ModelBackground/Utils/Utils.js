//Utilitaries;;

export function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}


export function getGhostIntensity(t) {
  return Math.sin(t * Math.PI);
}
