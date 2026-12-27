// Reglas del módulo de permisos, con datos de ejemplo
export const permissions = [
  { key: 'envios', parent: null },
  { key: 'envios.crear', parent: 'envios', request: 'POST /envios' },
  { key: 'envios.autorizar', parent: 'envios', request: 'PUT /envios/8' },
  { key: 'cotizaciones', parent: null },
  { key: 'cotizaciones.crear', parent: 'cotizaciones', request: 'POST /cotizaciones' },
  { key: 'usuarios', parent: null },
  { key: 'usuarios.editar', parent: 'usuarios', request: 'PUT /usuarios/3' }
]

export const rolePermissions = {
  almacen: ['envios', 'envios.crear'],
  compras: ['cotizaciones', 'cotizaciones.crear'],
  super: []
}

export const SUPERUSER = 'super'

// Devuelve de dónde sale cada permiso concedido: super, role, direct o parent
export function resolvePermissions(role, direct) {
  const granted = new Map()

  if (role === SUPERUSER) {
    permissions.forEach(({ key }) => granted.set(key, 'super'))
    return granted
  }

  rolePermissions[role].forEach((key) => granted.set(key, 'role'))
  direct.forEach((key) => {
    if (granted.has(key)) return
    granted.set(key, 'direct')
    const { parent } = permissions.find((item) => item.key === key)
    if (parent && !granted.has(parent)) granted.set(parent, 'parent')
  })

  return granted
}
