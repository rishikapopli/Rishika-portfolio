export type PanelKind = 'hack' | 'club' | 'voice' | 'exchange' | 'place';
export type OpenPanel = (kind: PanelKind, id: string) => void;
