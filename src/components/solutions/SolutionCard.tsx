'use client';

import * as React from 'react';
import Link from 'next/link';
import { Product } from '@/config/industries';
import { ProductQuickViewModal } from '@/components/products/ProductQuickViewModal';
import { ArrowRight, Box, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

interface SolutionCardProps {
  product: Product;
  industrySlug: string;
}

export function SolutionCard({ product, industrySlug }: SolutionCardProps) {
  const [showModal, setShowModal] = React.useState(false);

  return (
    <>
      <motion.div 
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.995 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="group bg-[#181818] border border-[#33302C] rounded-none p-6 sm:p-7 hover:border-[#FF9B36]/60 transition-colors duration-200 flex flex-col justify-between relative overflow-hidden will-change-transform"
      >
        <div>
          {/* Top Row: Icon Badge & Quick View Button */}
          <div className="flex items-center justify-between mb-5">
            <div className="w-10 h-10 rounded-none bg-[#111111] border border-[#33302C] group-hover:bg-[#FF9B36] group-hover:text-[#0B0B0B] text-[#FF9B36] flex items-center justify-center transition-colors duration-200">
              <Box className="w-5 h-5" />
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#111111] hover:bg-[#FF9B36] hover:text-[#0B0B0B] text-[#C5BDB2] text-[11px] font-mono font-bold border border-[#33302C] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          </div>

          {/* Product Name */}
          <h4 className="text-lg font-bold text-[#F8F6F2] mb-2 group-hover:text-[#FF9B36] transition-colors duration-200">
            {product.name}
          </h4>

          {/* Short Description */}
          <p className="text-sm text-[#C5BDB2] leading-relaxed line-clamp-2 mb-6">
            {product.shortDescription}
          </p>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-[#292724] flex items-center justify-between text-xs font-semibold text-[#C5BDB2]">
          <button
            onClick={() => setShowModal(true)}
            className="text-[#FF9B36] hover:text-[#F3D0A1] font-mono text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>Live Credentials</span>
          </button>

          <Link
            href={`/solutions/${industrySlug}`}
            className="inline-flex items-center gap-1.5 text-[#C5BDB2] hover:text-[#F8F6F2] transition-colors group/btn"
          >
            <span>Explore Solution</span>
            <ArrowRight className="w-4 h-4 text-[#918A80] group-hover/btn:text-[#FF9B36] group-hover/btn:translate-x-1 transition-all duration-200" />
          </Link>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      {showModal && (
        <ProductQuickViewModal
          product={product}
          industrySlug={industrySlug}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
