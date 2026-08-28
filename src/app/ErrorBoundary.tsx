import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // 기술 정보는 화면에 노출하지 않는다(계획 §11).
    console.error("활동 렌더링 오류", error.message, errorInfo.componentStack);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <p>활동을 다시 불러오지 못했어요.</p>
          <button
            type="button"
            className="action-button action-button--primary"
            onClick={() => window.location.reload()}
          >
            처음부터 다시 하기
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
