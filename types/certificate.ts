export type PageSize = 'A4' | 'Letter' | 'Custom';
export type Orientation = 'landscape' | 'portrait';
export type ElementType = 'text' | 'image' | 'shape' | 'qr';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface BackgroundConfig {
  type: 'color' | 'gradient' | 'image';
  color?: string;
  gradient?: {
    type: 'linear' | 'radial';
    colors: string[];
    angle?: number;
  };
  imageUrl?: string;
}

export interface TextProperties {
  content: string;
  fontSize: number;
  fontFamily: string;
  color: string;
  fontWeight: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
  textAlign: 'left' | 'center' | 'right';
  letterSpacing?: number;
  lineHeight?: number;
}

export interface ImageProperties {
  url: string;
  opacity?: number;
  borderRadius?: number;
}

export interface ShapeProperties {
  shapeType: 'rectangle' | 'circle' | 'line';
  fillColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
  borderRadius?: number;
}

export interface QRProperties {
  data: string;
  size: number;
  backgroundColor?: string;
  foregroundColor?: string;
}

export type ElementProperties = TextProperties | ImageProperties | ShapeProperties | QRProperties;

export interface TemplateElement {
  id: string;
  type: ElementType;
  position: Position;
  size: Size;
  properties: ElementProperties;
  isVariable: boolean;
  variableName?: string;
  rotation?: number;
  opacity?: number;
}

export interface TemplateConfig {
  pageSize: PageSize;
  orientation: Orientation;
  customSize?: Size;
  background: BackgroundConfig;
  elements: TemplateElement[];
}

export interface CertificateTemplate {
  id: string;
  name: string;
  description?: string;
  category: string;
  thumbnail: string;
  isAIGenerated: boolean;
  isCustom: boolean;
  isPublic: boolean;
  config: TemplateConfig;
  createdAt: Date;
  updatedAt: Date;
  userId?: string;
}

export interface CertificateData {
  templateId: string;
  variables: Record<string, string>;
}

export interface GeneratedCertificate {
  id: string;
  templateId: string;
  data: Record<string, string>;
  pdfUrl?: string;
  createdAt: Date;
}
