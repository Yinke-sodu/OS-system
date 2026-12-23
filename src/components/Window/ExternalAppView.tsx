interface ExternalAppViewProps {
  url: string
  title: string
}

/**
 * 外部应用视图：在 OS 窗口内容区通过 iframe 加载已部署的 App 页面，
 * 保持桌面图标启动、窗口容器、任务栏 Tab 等 OS 交互一致。
 */
export function ExternalAppView({ url, title }: ExternalAppViewProps) {
  return (
    <iframe
      src={url}
      title={title}
      className="h-full w-full border-0 bg-white"
      allow="clipboard-read; clipboard-write; fullscreen"
    />
  )
}
