FROM python:3.12-alpine

WORKDIR /app
RUN adduser -D appuser

COPY server.py .
RUN mkdir -p /data && chown -R appuser:appuser /app /data

USER appuser
ENV HOST=0.0.0.0 PORT=8000 DB_PATH=/data/pulse.db
EXPOSE 8000

CMD ["python3", "server.py"]
