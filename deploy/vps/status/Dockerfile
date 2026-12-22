FROM alpine:3.21
RUN apk add --no-cache curl jq
COPY status.sh /usr/local/bin/status.sh
# compose sets the uid (LIVE_UID) to match the owner of ./live.
USER 65534
ENTRYPOINT ["/bin/sh", "/usr/local/bin/status.sh"]
