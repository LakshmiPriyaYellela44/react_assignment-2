from setuptools import setup, find_packages

setup(
    name='python_boilerplate',
    version='1.0.0',
    packages=find_packages(),
    entry_points={
        'console_scripts': [
            'python_boilerplate = src.main:main',
        ],
    },
    install_requires=[
        'python-dotenv>=1.0.0',
        'pytest>=7.0.0',
        'click>=8.1.0',
        'pydantic>=2.0.0'
    ],
    extras_require={
        'dev': [
            'pytest-cov',
        ]
    },
)