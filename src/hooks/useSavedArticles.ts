import { useCallback, useEffect, useState } from "react";
import type { Article, SavedArticle } from "../types/api.types";


// KEY used to store saved articles in localStorage
const STORAGE_KEY = "orbit-explorer-saved-articles";

//Getting saved articles from 
const getSavedArticles = (): SavedArticle[] => {

    try {
        if (typeof window === "undefined") {
            return [];
        }

        const StoredArticles = localStorage.getItem(STORAGE_KEY);

        if (!StoredArticles) {
            return [];
        }

        const parsedData = JSON.parse(StoredArticles);

        if (!Array.isArray(parsedData)) {
            return [];
        }

        // Validation 
        return parsedData.filter(
            (item): item is SavedArticle =>
                typeof item === "object" &&
                item !== null &&
                "article" in item &&
                typeof item.article === "object" &&
                item.article !== null &&
                "id" in item.article &&
                typeof item.article.id === "number" &&
                "savedAt" in item &&
                typeof item.savedAt === "string"
        );

    }

    catch (error) {
        console.log("Unable to retrive the saved articles:", error);

        return [];
    }

};

const useSavedArticles = () => {

    // State for saved articles
    const [savedArticles, setSavedArticles] = useState(getSavedArticles);

    // useEffect to set saved article items into localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(savedArticles))
        }
        catch (error: unknown) {
            console.error("Unable to save articles.", error);
        }
    }, [savedArticles]);

    const isSaved = useCallback((articleId: number): boolean => {

        return savedArticles.some((savedarticle) => savedarticle.article.id === articleId);
    }, [savedArticles]);

    // Save or remove an article
    const toggleSaved = useCallback((article: Article): void => {
        setSavedArticles((previousArticles) => {
            const alreadySaved = previousArticles.some((savedArticle) => savedArticle.article.id === article.id);
            if (alreadySaved) {
                return previousArticles.filter(
                    (SavedArticle) => SavedArticle.article.id !== article.id
                );
            }
            return [
                {
                    article,
                    savedAt: new Date().toISOString()
                },
                ...previousArticles
            ];
        });
    }, []);


    // Remove one article 
    const removeArticle = useCallback((articleId: number): void => {
        setSavedArticles((previousArticles) =>
            previousArticles.filter(
                (savedArticle) =>
                    savedArticle.article.id !== articleId
            ));
    }, [])



    // Remove all article which  were saved
    const removeAllArticles = useCallback((): void => {
setSavedArticles([]);
    }, []); 

    return {
        savedArticles,
        isSaved,
        toggleSaved,
        removeAllArticles,
        removeArticle,
        savedCount: savedArticles.length,
    }
}
export default useSavedArticles;