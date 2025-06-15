import { Chip } from '@/components/ui/chip';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const BlogCard = ({ post }) => {
  const motionX = useMotionValue(0);
  const motionY = useMotionValue(0);

  const rotateX = useTransform(motionY, [-100, 100], [30, -30]);
  const rotateY = useTransform(motionX, [-100, 100], [-30, 30]);

  const springConfig = { damping: 20, stiffness: 150 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left - width / 2;
    const y = clientY - top - height / 2;
    motionX.set(x);
    motionY.set(y);
  };

  const handleMouseLeave = () => {
    motionX.set(0);
    motionY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative w-full h-96"
    >
      <Link href={`/blogs/${post.slug}`} className="block w-full h-full">
        <div
          style={{ transform: 'translateZ(75px)', transformStyle: 'preserve-3d' }}
          className="absolute inset-4 rounded-xl bg-card border shadow-lg group"
        >
          <motion.div
            layoutId={`card-image-${post.slug}`}
            className="absolute inset-0"
          >
            <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover rounded-xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-xl" />
          </motion.div>
          <div style={{ transform: 'translateZ(50px)' }} className="absolute bottom-4 left-4 right-4 p-4">
            <motion.h3 layoutId={`card-title-${post.slug}`} className="text-2xl font-bold text-blue-primary mb-2">{post.title}</motion.h3>
            <motion.p layoutId={`card-category-${post.slug}`} className=""><Chip className="gap-1 text-white" color="orange" radius="pill" size="sm" border="none">{post?.category?.name}</Chip></motion.p>
          </div>
          <div className="absolute top-4 right-4 bg-background/50 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowRight className="text-blue-primary" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogCard;