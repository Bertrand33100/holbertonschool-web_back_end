#!/usr/bin/env python3
"""Pagination helper functions."""


def index_range(page: int, page_size: int) -> tuple:
    """Return the start and end indexes for a page of results."""
    start = (page - 1) * page_size
    end = page * page_size
    return (start, end)
