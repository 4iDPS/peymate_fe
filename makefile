all:
	@echo "Please specify a target to build"
	@echo "\t local \t\t: make deploy network=local"
	@echo "\t playground \t: make deploy network=playground"
	@echo "\t ic \t\t: make deploy network=ic"
deploy:
	@echo "Deploying network $(network)"
	npm run build
	dfx build
	dfx deploy --network=$(network)