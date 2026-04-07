from setuptools import setup, find_packages

setup(
    name="YourProjectName",
    version="0.1.0",
    packages=find_packages(),
    install_requires=[
        'fastapi',
        'uvicorn[standard]',
        'python-dotenv',
        'pytest',
        'pytest-asyncio',
        'flake8',
        'black'
    ],
    entry_points={
        'console_scripts': [
            'start-app=src.main:run'
        ],
    },
)