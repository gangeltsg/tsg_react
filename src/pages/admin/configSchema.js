// Per-component structural options (props), distinct from text content.
// Each selected block that has a schema here shows a settings form in the
// builder. Values are passed to the component as its `config` prop.
// `type`: 'text' | 'area' | 'boolean'. `default` seeds new pages.

export const CONFIG_SCHEMA = {
  trustBar: [
    { key: 'title', label: 'Title', type: 'text', default: '' },
    { key: 'description', label: 'Description', type: 'area', default: '' },
    { key: 'showMap', label: 'Show map', type: 'boolean', default: false },
  ],
}

// Merge a block's stored config over its schema defaults so components always
// receive a complete config object.
export function getBlockConfig(blockKey, config = {}) {
  const schema = CONFIG_SCHEMA[blockKey]
  if (!schema) return {}
  const stored = config[blockKey] ?? {}
  return schema.reduce((acc, field) => {
    acc[field.key] = stored[field.key] ?? field.default
    return acc
  }, {})
}
