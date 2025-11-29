
export interface PageContainer {
  children: React.ReactNode
}

export type HeaderAction = {
  name: string
  method: () => void
}

export interface HeaderContentContainer {
  title: string;
  description: string;
  actions?: HeaderAction[];
}
