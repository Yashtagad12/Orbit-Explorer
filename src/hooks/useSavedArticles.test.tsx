
import {
  describe,
  expect,
  it,
  beforeEach,
} from "vitest";

import {
  renderHook,
  act,
} from "@testing-library/react";

import useSavedArticles from "./useSavedArticles";

import type { Article } from "../types/article.types";

const mockArticle: Article = {
  id: 101,
  title: "NASA Discovers New Planet",
  url: "https://example.com/article",
  image_url: "https://example.com/image.jpg",
  news_site: "NASA",
  summary: "A new discovery beyond our solar system.",
  published_at: "2026-12-20T10:00:00Z",
  updated_at: "2026-12-20T10:00:00Z",
  featured: false,
};

describe("useSavedArticles Hook", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts with an empty saved articles list", () => {
    const { result } = renderHook(() => useSavedArticles());

    expect(result.current.savedArticles).toHaveLength(0);
  });

  it("saves an article successfully", () => {
    const { result } = renderHook(() => useSavedArticles());

    act(() => {
      result.current.toggleSaved(mockArticle);
    });

    expect(result.current.savedArticles).toHaveLength(1);

    expect(
      result.current.isSaved(mockArticle.id)
    ).toBe(true);
  });

  it("removes an already saved article", () => {
    const { result } = renderHook(() => useSavedArticles());

    act(() => {
      result.current.toggleSaved(mockArticle);
    });

    act(() => {
      result.current.toggleSaved(mockArticle);
    });

    expect(result.current.savedArticles).toHaveLength(0);

    expect(
      result.current.isSaved(mockArticle.id)
    ).toBe(false);
  });

  it("does not save duplicate articles", () => {
    const { result } = renderHook(() => useSavedArticles());

    act(() => {
      result.current.toggleSaved(mockArticle);
      result.current.toggleSaved(mockArticle);
    });

    expect(result.current.savedArticles).toHaveLength(0);
  });

  it("removes an article using removeSaved", () => {
    const { result } = renderHook(() => useSavedArticles());

    act(() => {
      result.current.toggleSaved(mockArticle);
    });

    act(() => {
      result.current.removeArticle(mockArticle.id);
    });

    expect(result.current.savedArticles).toHaveLength(0);
  });

  it("clears all saved articles", () => {
    const secondArticle = {
      ...mockArticle,
      id: 102,
      title: "Another Space Discovery",
    };

    const { result } = renderHook(() => useSavedArticles());

    act(() => {
      result.current.toggleSaved(mockArticle);
      result.current.toggleSaved(secondArticle);
    });

    expect(result.current.savedArticles).toHaveLength(2);

    act(() => {
      result.current.removeArticle(mockArticle.id);
    });

    expect(result.current.savedArticles).toHaveLength(1);
  });

  it("persists saved articles in localStorage", () => {
    const { result } = renderHook(() => useSavedArticles());

    act(() => {
      result.current.toggleSaved(mockArticle);
    });

    const storedArticles = JSON.parse(
      localStorage.getItem("orbit-explorer-saved-articles") || "[]"
    );

    expect(storedArticles).toHaveLength(1);
    expect(storedArticles[0].article.id).toBe(mockArticle.id);
  });
});
