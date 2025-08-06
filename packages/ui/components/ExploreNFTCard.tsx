"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { NFTCardData } from "../types";

interface NFTCardProps {
  nft: NFTCardData;
  onClick: () => void;
}

export function ExploreNFTCard({ nft, onClick }: NFTCardProps) {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md cursor-pointer transform transition-all duration-200"
      whileHover={{
        scale: 1.02,
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={nft.image}
          alt={nft.title}
          fill
          className="object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>

      <div className="p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={nft.creator.avatar}
              alt={nft.creator.name}
              fill
              className="object-cover"
            />
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            {nft.creator.name}
          </span>
        </div>
        {nft?.title && (
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {nft?.title}
          </h3>
        )}
      </div>
    </motion.div>
  );
}
