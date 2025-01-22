version := V0.$(shell date +%m%d.%H%M%S)
all:
	@echo "Please specify a target to build"
	@echo "\t local \t\t: make deploy network=local"
	@echo "\t playground \t: make deploy network=playground"
	@echo "\t ic \t\t: make deploy network=ic"
deploy:
	@echo "Deploying network $(network) with version $(version)"
	git tag $(version)
	git push origin $(version)
	echo '{"version": "$(version)"}' > ./public/version.json
	npm run build
	dfx build
	dfx deploy --network=$(network)
	git reset --hard HEAD