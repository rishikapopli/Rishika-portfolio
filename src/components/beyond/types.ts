export type PanelKind = 'hack' | 'community' | 'voice' | 'culture';
export type OpenPanel = (kind: PanelKind, id: string) => void;
