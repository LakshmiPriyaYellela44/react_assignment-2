from setuptools import setup, find_packages

setup(
    name='your_project_name',
    version='0.1.0',
    packages=find_packages(),
    install_requires=[
        'fastapi',
        'uvicorn[standard]',
        'pytest',
        'flake8',
        'black'
    ],
    entry_points={
        'console_scripts': [
            'start_app=src.main:app'
        ],
    },
)