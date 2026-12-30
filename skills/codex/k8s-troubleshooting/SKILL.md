---
name: k8s-troubleshooting
description: 定位 Kubernetes 的 Pending、CrashLoopBackOff、OOMKilled、镜像拉取、探针、发布失败及 Service/DNS 网络异常。
---

# Kubernetes 故障排查

优先分析已提供的事件、日志和清单。连接集群时先核对 kubectl config current-context 与用户目标，后续显式传 --context 和 -n。记录时间窗、工作负载、受影响副本、发布版本及节点分布。限制输出范围并脱敏，不读取 Secret 内容。

## 最短排查路径

先看 Pod 状态、conditions、ownerReferences、容器及 init 容器的 state、lastState、restartCount，再按对象 UID 过滤事件，避免同名旧 Pod 混入。事件过期不代表未发生故障。

- Pending 先看 PodScheduled。FailedScheduling 对照 requests、可分配资源、污点、亲和性、拓扑与 PVC。已调度则看挂载、镜像、沙箱网络和初始化事件。
- ImagePullBackOff 从事件区分镜像名或标签不存在、认证、限流、证书和节点网络。核对实际镜像及拉取凭据引用。
- CrashLoopBackOff 指定容器读取 kubectl logs 的 --previous --timestamps --tail=100，再对照当前日志、退出原因与探针事件。readiness 失败通常只影响流量，检查 startup 和 liveness 是否触发重启。
- OOMKilled 对照内存限制、历史峰值、节点压力和驱逐事件。退出码 137 或重启后的低内存快照不能单独证明 OOM。
- 发布异常比较新旧 ReplicaSet 的镜像摘要、配置引用、就绪副本及 Deployment conditions。先保留故障证据，再评估回滚。
- 服务不通按客户端、DNS、Service、EndpointSlice、Pod 监听端口逐层定位。检查 selector、ready、targetPort、NetworkPolicy 双向规则和入口路由。创建调试 Pod 或进入容器前确认范围与权限。

列出已证实原因或最可能假设、能区分假设的下一项检查和最小修复。线上变更结合 $production-ops-guardrails。复查就绪副本、重启增量、事件及原请求路径，注明观察时长。
