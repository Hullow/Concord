# **************************************************************************** #
#                                                                              #
#                                                         :::      ::::::::    #
#    Makefile                                           :+:      :+:    :+:    #
#                                                     +:+ +:+         +:+      #
#    By: coffor <coffor@student.42.fr>              +#+  +:+       +#+         #
#                                                 +#+#+#+#+#+   +#+            #
#    Created: 2025/02/10 15:00:54 by coffor            #+#    #+#              #
#    Updated: 2026/02/21 12:58:24 by coffor           ###   ########.fr        #
#                                                                              #
# **************************************************************************** #

RM := rm -rf

NAME := concord
DOCKER_COMPOSE := docker compose -f srcs/docker-compose.yml

all: $(NAME)

$(NAME):
	$(DOCKER_COMPOSE) up -d
start:
	$(DOCKER_COMPOSE) start

stop:
	$(DOCKER_COMPOSE) stop

clean:
	$(DOCKER_COMPOSE) down
	
	
fclean: clean
	$(DOCKER_COMPOSE) down -v --rmi all --remove-orphans

re: fclean all
