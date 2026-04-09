FROM node:22-bookworm

RUN apt-get update \
	&& export DEBIAN_FRONTEND=noninteractive \
	&& apt-get install -y --no-install-recommends git git-lfs jq openssh-client rsync tree \
	&& rm -rf /var/lib/apt/lists/*

RUN git lfs install --system
