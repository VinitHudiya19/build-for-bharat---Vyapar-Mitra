FROM python:3.12-slim AS dependencies
WORKDIR /build
COPY requirements.txt .
RUN python -m venv /opt/venv && /opt/venv/bin/pip install --no-cache-dir -r requirements.txt

FROM python:3.12-slim
ENV PATH="/opt/venv/bin:$PATH" PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
RUN groupadd --system --gid 10001 vyapar && useradd --system --uid 10001 --gid vyapar vyapar \
    && install -d -o vyapar -g vyapar /app/data
COPY --from=dependencies /opt/venv /opt/venv
COPY app.py .
COPY static/ static/
USER 10001:10001
EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
