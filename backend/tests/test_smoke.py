"""Verify the backend package can be imported."""

from importlib.metadata import version

import mistergrey_backend


def test_backend_package_imports() -> None:
    assert mistergrey_backend.__name__ == "mistergrey_backend"
    assert mistergrey_backend.__version__ == version("mistergrey-backend")
