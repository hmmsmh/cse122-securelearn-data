FROM nginxinc/nginx-unprivileged:stable-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
LABEL org.opencontainers.image.source="https://github.com/hmmsmh/cse122-securelearn-data"

COPY docker/default.conf /etc/nginx/conf.d/default.conf
COPY *.html db.json /srv/securelearn/
# Khi URL sai nằm trong thư mục con, trang 404 vẫn phải tải CSS và JS từ gốc.
USER root
RUN sed -i 's|<head>|<head><base href="/">|' /srv/securelearn/404.html
USER 101
COPY assets/ /srv/securelearn/assets/
COPY css/ /srv/securelearn/css/
COPY js/ /srv/securelearn/js/
COPY pages/ /srv/securelearn/pages/
EXPOSE 8080
