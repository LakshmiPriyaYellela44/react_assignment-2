from setuptools import setup, find_packages

setup(
    name='template_project',
    version='0.1.0',
    packages=find_packages(),
    include_package_data=True,
    install_requires=[
        'fastapi==0.78.0',
        'uvicorn[standard]==0.17.6',
        'pytest==7.1.2',
        'python-dotenv==0.20.0',
        'httpx==0.23.0'
    ],
    entry_points={
        'console_scripts': [
            'start-app=template_project.src.main:run',
        ],
    },
)