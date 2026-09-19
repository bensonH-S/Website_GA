export type Store = {
  name: string;
  region: string;
  lat: number;
  lng: number;
};

export const STORES: Store[] = [
  { name: "SCRN 706/707 Bloco E, Loja 32", region: "Asa Norte", lat: -15.7625, lng: -47.8782 },
  { name: "ST SHCGN CRN 706/707 Bl G", region: "Asa Norte", lat: -15.7628, lng: -47.8788 },
  { name: "SCRN 706/707 Bloco E", region: "Asa Norte", lat: -15.7622, lng: -47.878 },
  { name: "SHCN CL 201 Bloco C, Lojas 16/18/20/44/48", region: "Asa Norte", lat: -15.766, lng: -47.883 },
  { name: "SHCNW CRENW Nº 01, Loja 01", region: "Asa Norte / Noroeste", lat: -15.7488, lng: -47.91 },
  { name: "CLS 408 Bloco D, Lojas 33 e 35", region: "Asa Sul", lat: -15.817, lng: -47.902 },
  { name: "SCS Quadra 08, Bloco B, Ed. Venâncio 2000", region: "Asa Sul", lat: -15.798, lng: -47.892 },
  { name: "SIG Quadra 6, Nº 15, Office 300", region: "Sudoeste", lat: -15.7995, lng: -47.9145 },
  { name: "SHIS QI 5, Bloco A, Loja 15, Gilberto Salomão", region: "Lago Sul", lat: -15.8443, lng: -47.873 },
  { name: "Rua Copaíba, Lote 01, Loja 182", region: "Águas Claras", lat: -15.8358, lng: -48.025 },
  { name: "Q AOS EA 2/8, Lojas 211/212, Terraço Shopping", region: "Águas Claras", lat: -15.839, lng: -48.029 },
  { name: "Quadra 14, Área Especial, Lotes 12-16", region: "Sobradinho", lat: -15.6533, lng: -47.795 },
  { name: "SIA Quadra 10, Conj. 1, Lote 09", region: "Zona Industrial (Guará)", lat: -15.809, lng: -47.962 },
  { name: "ST SCEE/Sul, SGCV Boxe 17", region: "Zona Industrial", lat: -15.824, lng: -47.945 },
  { name: "SRLQ 103, Lote 3, Loja 02B", region: "Recanto das Emas", lat: -15.907, lng: -48.064 },
  { name: "Quadra 201, Conjunto 1, Lote 7", region: "Samambaia Norte", lat: -15.8755, lng: -48.086 },
  { name: "Ponte Alta de Cima, Chácara 26", region: "Ponte Alta Norte (Gama)", lat: -15.992, lng: -48.071 },
  { name: "Quadra 1, Lote 01, Loja 324, Parque Esplanada III", region: "Valparaíso (GO)", lat: -16.064, lng: -47.976 },
  { name: "Quadra 1, Conjunto 3, Lote 04", region: "Morro Azul", lat: -15.728, lng: -47.645 },
  { name: "Av. Orcalino Santos, Quadra 11, Loja 297, Centro", region: "Formosa (GO)", lat: -15.5378, lng: -47.3344 },
  { name: "R. Nossa Senhora do Carmo, 352, Centro", region: "Formosa (GO)", lat: -15.539, lng: -47.336 },
  { name: "Quadra 3 Conjunto A, Lotes 59/60", region: "Entorno DF", lat: -15.883, lng: -48.015 },
  { name: "Av. Orcalino Santos, 297, Centro", region: "Caldas Novas (GO)", lat: -17.7453, lng: -48.627 },
  { name: "R. Nossa Senhora do Carmo, 338, Centro", region: "Unaí (MG)", lat: -16.357, lng: -46.9056 },
];

export function storesByRegion() {
  const map = new Map<string, Store[]>();
  for (const store of STORES) {
    const list = map.get(store.region) ?? [];
    list.push(store);
    map.set(store.region, list);
  }
  return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0], "pt-BR"));
}
