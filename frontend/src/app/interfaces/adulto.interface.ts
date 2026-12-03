export interface AdultoMayor {
  id?: number;
  nombre_completo: string;
  fecha_nacimiento: string; // <-- CAMBIO: Ahora es fecha_nacimiento en lugar de edad
  enfermedades?: string;
  familiar_responsable: string;
  telefono_contacto: string;
  direccion: string;
  estado?: string;
  ultima_visita_fecha?: string; 
  ultima_visita_por?: string;
}