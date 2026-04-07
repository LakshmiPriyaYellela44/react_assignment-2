# Python Project Boilerplate

This is a standardized Python boilerplate for new projects, designed to streamline the setup process and accelerate development with a focus on consistency and extensibility.

## Features

- Well-defined folder structure for source code, tests, and documentation.
- Environment configurations using `.env` for sensitive/variable settings.
- Dependency management with separate requirements files for production and development.
- Integrated testing framework using pytest.
- Code quality checks using black for formatting and flake8 for linting.
- Git repository setup with a tailored `.gitignore`.
- CLI entry point for applications using FastAPI.
- Comprehensive documentation setup using Sphinx (optional).

## Installation

1. Clone this repository.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   pip install -r requirements-dev.txt
   ```
3. Copy `.env.example` to `.env` and adjust the settings according to your environment.

## Usage

To start the application: