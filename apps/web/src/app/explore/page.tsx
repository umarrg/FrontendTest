"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExploreNFTCard, TextSemiBoldSans } from "ui";
import { NFTCardSkeleton } from "ui";
import { NFTModal } from "ui";
import Head from "next/head";
import { fetchExploreData } from "lib";
import { TextNormalSans } from "ui/components/TextNormalSans";
import { NFTCardData } from "ui/types";

export default function ExplorePage() {
  const [nfts, setNfts] = useState<NFTCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNft, setSelectedNft] = useState<NFTCardData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchNfts = async () => {
      try {
        const data = await fetchExploreData();
        setNfts(data);
      } catch (error) {
        console.error("Failed to fetch NFTs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNfts();
  }, []);

  const handleCardClick = (nft: NFTCardData) => {
    setSelectedNft(nft);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedNft(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <>
      <Head>
        <title>Explore NFTs - Discover Amazing Digital Art</title>
        <meta
          name="description"
          content="Explore a curated collection of unique NFTs from talented creators. Discover, collect, and trade digital art on our marketplace."
        />
        <meta
          name="keywords"
          content="NFT, digital art, blockchain, collectibles, marketplace, crypto art"
        />
        <meta
          property="og:title"
          content="Explore NFTs - Discover Amazing Digital Art"
        />
        <meta
          property="og:description"
          content="Explore a curated collection of unique NFTs from talented creators."
        />
        <meta property="og:type" content="website" />
      </Head>
      <div className="min-h-screen w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          >
            <TextSemiBoldSans
              tag="h1"
              className="text-lg md:text-[28px] mb-0 md:mb-4 text-purple"
            >
              Explore NFTs
            </TextSemiBoldSans>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            <TextNormalSans tag="p" className="md:text-lg">
              Discover unique digital artworks from talented creators around the
              world
            </TextNormalSans>
          </motion.p>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <NFTCardSkeleton />
                </motion.div>
              ))
            : nfts?.map((nft) => (
                <motion.div key={nft.id} variants={itemVariants}>
                  <ExploreNFTCard
                    nft={nft}
                    onClick={() => handleCardClick(nft)}
                  />
                </motion.div>
              ))}
        </motion.div>
        {!loading && nfts?.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
              No NFTs found
            </p>
            <p className="text-gray-500 dark:text-gray-500">
              Check back later for new additions to the collection
            </p>
          </motion.div>
        )}

        <NFTModal
          nft={selectedNft}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </>
  );
}
