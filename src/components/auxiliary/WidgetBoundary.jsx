import { Component } from "react"

export default class WidgetBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() { return { hasError: true } }

  componentDidCatch(error, info) {
    fetch("/crash", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ widget: this.props.name, message: String(error), stack: info.componentStack }),
    }).catch(() => {})
  }

  componentDidUpdate(previousProps) {
    if (this.state.hasError && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-gray-800 rounded-2xl p-4 w-full h-full flex items-center justify-center">
          <p className="text-gray-500 text-sm">{this.props.name} unavailable</p>
        </div>
      )
    }
    return this.props.children
  }
}