import argparse
from src.config.config_loader import ConfigLoader
from src.logging import setup_logging

def main():
    parser = argparse.ArgumentParser(description="Python Boilerplate CLI")
    parser.add_argument('--config', help='Path to configuration file', default='.env')
    args = parser.parse_args()

    config = ConfigLoader(args.config)
    logger = setup_logging('app')
    logger.info("Application started")
    # Example usage of the config
    api_key = config.require('API_KEY')
    logger.info(f"API Key: {api_key}")

if __name__ == '__main__':
    main()