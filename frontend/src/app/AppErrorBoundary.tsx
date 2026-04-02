import { colors as C } from "@/shared/theme/colors";
import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: Error | null };

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("AppErrorBoundary:", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 24, fontFamily: "system-ui", color: C.text }}>
          <h2 style={{ color: C.red }}>Algo correu mal</h2>
          <p style={{ color: C.text2 }}>{this.state.error.message}</p>
          <button
            type="button"
            style={{
              marginTop: 12,
              padding: "8px 16px",
              borderRadius: 8,
              border: `1px solid ${C.border}`,
              cursor: "pointer",
            }}
            onClick={() => this.setState({ error: null })}
          >
            Tentar novamente
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
