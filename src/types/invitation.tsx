export interface TextPosition {
  x: number
  y: number
}

export interface BlockSettings {
  fontSize: number
  textWidth: number
  fontFamily: string
  color: string
}

export interface InvitationData {
  invitationTo: string
  mainText: string
  dateTime: string
  location: string
  hosts: string
  textPositions: Record<string, TextPosition>
  blockSettings: Record<string, BlockSettings>
  template: string
  customImage?: string
  lineSpacing: number
  overlayOpacity: number
  isBold: boolean
  isItalic: boolean
}