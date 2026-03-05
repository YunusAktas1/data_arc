export class ViewportController {
  constructor({ minZoom = 0.25, maxZoom = 2.2 } = {}) {
    this.minZoom = minZoom;
    this.maxZoom = maxZoom;
  }

  clampZoom(zoom) {
    return Math.min(this.maxZoom, Math.max(this.minZoom, zoom));
  }

  beginPan(clientX, clientY, panX, panY) {
    return {
      panStartX: clientX - panX,
      panStartY: clientY - panY
    };
  }

  computePan(clientX, clientY, panStartX, panStartY) {
    return {
      panX: clientX - panStartX,
      panY: clientY - panStartY
    };
  }
}
