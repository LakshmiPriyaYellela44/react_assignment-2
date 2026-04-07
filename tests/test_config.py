import pytest
from src.config.config_loader import ConfigLoader

def test_require_existing_key(config):
    assert config.require('EXISTING_KEY') == 'value'

def test_require_non_existing_key(config):
    with pytest.raises(Exception):
        config.require('NON_EXISTING_KEY')