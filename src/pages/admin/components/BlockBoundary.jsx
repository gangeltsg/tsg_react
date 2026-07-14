import { Component } from 'react'

// Isolates a single previewed block. Some marketing sections do heavy,
// side-effectful work (Hero mounts a live Leaflet map with geolocation),
// which can throw during the rapid mount/reorder cycles of the builder.
// A boundary keeps one failing block from crashing the whole preview.
export default class BlockBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  // Re-render the child if the block changed (e.g. removed then re-added).
  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null })
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto max-w-2xl my-4 rounded-lg border border-dashed border-amber-300 bg-amber-50 px-4 py-6 text-center">
          <p className="text-sm font-semibold text-amber-700">
            “{this.props.label}” couldn’t render in preview
          </p>
          <p className="mt-1 text-xs text-amber-600">
            This block does live work (maps, geolocation) that can fail in the builder. It will still
            work on the published page.
          </p>
        </div>
      )
    }
    return this.props.children
  }
}
