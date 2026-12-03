"""Exercise the benchmark harness with a backend package import."""

from importlib import import_module

from pytest_benchmark.fixture import BenchmarkFixture


def test_package_import_benchmark(benchmark: BenchmarkFixture) -> None:
    package = benchmark(import_module, "mistergrey_backend")
    assert package.__name__ == "mistergrey_backend"
