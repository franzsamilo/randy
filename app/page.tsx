"use client";

import { motion } from "motion/react";

// Custom SVG Icons
const RandyMascotIcon = ({ className = "h-16 w-16" }: { className?: string }) => (
  <svg
    viewBox="0 0 80 80"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <motion.ellipse
      cx="40"
      cy="45"
      rx="28"
      ry="25"
      fill="#FF6B35"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
    />
    <motion.circle
      cx="40"
      cy="32"
      r="18"
      fill="#FFB347"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
    />
    <motion.ellipse
      cx="32"
      cy="28"
      rx="3"
      ry="4"
      fill="#1a1a1a"
      animate={{ y: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
    />
    <motion.ellipse
      cx="48"
      cy="28"
      rx="3"
      ry="4"
      fill="#1a1a1a"
      animate={{ y: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0.2 }}
    />
    <motion.path
      d="M 35 38 Q 40 42 45 38"
      stroke="#1a1a1a"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    />
    <motion.ellipse
      cx="40"
      cy="58"
      rx="8"
      ry="4"
      fill="#E85D04"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ delay: 0.4, type: "spring", stiffness: 150 }}
    />
  </svg>
);

const DeliveryScooterIcon = () => (
  <svg
    viewBox="0 0 64 64"
    className="h-12 w-12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <motion.circle
      cx="18"
      cy="48"
      r="8"
      stroke="#FF6B35"
      strokeWidth="3"
      fill="none"
      initial={{ rotate: -360 }}
      animate={{ rotate: 0 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
    <motion.circle
      cx="46"
      cy="48"
      r="8"
      stroke="#FF6B35"
      strokeWidth="3"
      fill="none"
      initial={{ rotate: -360 }}
      animate={{ rotate: 0 }}
      transition={{ duration: 2, ease: "easeInOut", delay: 0.1 }}
    />
    <path
      d="M18 48 L26 32 L38 32 L46 48"
      stroke="#FF6B35"
      strokeWidth="2.5"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M26 32 L30 24 L34 32"
      stroke="#FFB347"
      strokeWidth="2"
      fill="none"
    />
    <motion.rect
      x="28"
      y="26"
      width="12"
      height="8"
      rx="2"
      fill="#FF6B35"
      animate={{ y: [26, 24, 26] }}
      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
    />
  </svg>
);

const FoodBoxIcon = () => (
  <svg
    viewBox="0 0 64 64"
    className="h-12 w-12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <motion.rect
      x="12"
      y="20"
      width="40"
      height="36"
      rx="4"
      fill="#FFB347"
      stroke="#FF6B35"
      strokeWidth="2"
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 12 }}
    />
    <motion.path
      d="M20 20 L32 8 L44 20"
      stroke="#FF6B35"
      strokeWidth="2"
      fill="none"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    />
    <motion.circle
      cx="32"
      cy="38"
      r="6"
      fill="#E85D04"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.4, type: "spring" }}
    />
  </svg>
);

const RandyProBadgeIcon = () => (
  <svg
    viewBox="0 0 48 48"
    className="h-10 w-10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <motion.path
      d="M24 4 L44 14 L44 34 L24 44 L4 34 L4 14 Z"
      fill="#FF6B35"
      stroke="#E85D04"
      strokeWidth="2"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    />
    <motion.text
      x="24"
      y="28"
      textAnchor="middle"
      fill="white"
      fontSize="14"
      fontWeight="bold"
      fontFamily="system-ui"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      P
    </motion.text>
  </svg>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50/50 overflow-x-hidden">
      {/* Navbar */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-orange-100"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <RandyMascotIcon className="h-10 w-10" />
          <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
            FoodRandy
          </span>
        </motion.div>
        <div className="flex items-center gap-4">
          <motion.a
            href="#randy-pro"
            className="text-sm font-medium text-zinc-600 hover:text-orange-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Randy Pro
          </motion.a>
          <motion.div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-100"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RandyProBadgeIcon />
            <span className="text-sm font-semibold text-orange-700">Try Randy Pro</span>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-200/30 via-transparent to-transparent" />
        <motion.div
          className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6"
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <RandyMascotIcon />
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl font-black mb-4 tracking-tight"
          >
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              FoodRandy
            </span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl text-zinc-600 mb-2 font-medium"
          >
            Your food delivery buddy who&apos;s always&nbsp;
            <motion.span
              className="inline-block text-orange-600 font-bold"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              Randy
            </motion.span>
            &nbsp;to help!
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-zinc-500 mb-8 max-w-xl"
          >
            From groceries to midnight snacks — Randy delivers with a smile (and sometimes a dad joke). 🍕
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-lg shadow-lg shadow-orange-200 hover:shadow-orange-300 transition-shadow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Order Randy&apos;s Way 🛵
            </motion.button>
            <motion.button
              className="px-8 py-4 rounded-2xl border-2 border-orange-300 text-orange-600 font-bold text-lg hover:bg-orange-50 transition-colors"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Meet Randy Pro
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Floating food icons */}
        <motion.div
          className="absolute top-1/4 left-10 text-4xl opacity-20"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          🍕
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-16 text-4xl opacity-20"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        >
          🍔
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 left-20 text-3xl opacity-20"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", delay: 1 }}
        >
          🥡
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 right-10 text-3xl opacity-20"
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 0.3 }}
        >
          🍜
        </motion.div>
      </section>

      {/* Randy Pro Section */}
      <section
        id="randy-pro"
        className="py-24 px-6 bg-gradient-to-b from-orange-100/50 to-white"
      >
        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center text-center mb-16"
          >
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <RandyProBadgeIcon />
              <h2 className="text-4xl sm:text-5xl font-black text-zinc-800">
                Randy Pro
              </h2>
            </motion.div>
            <p className="text-xl text-zinc-600 max-w-2xl">
              For the Randy enthusiast who wants it all. Free delivery, Randy Rewards, and exclusive access to &quot;Randy&apos;s Dad Jokes of the Day.&quot;
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {[
              {
                icon: <DeliveryScooterIcon />,
                title: "Randy Rush Delivery",
                desc: "Your food arrives before you finish saying 'I'm so Randy for pizza'",
              },
              {
                icon: <FoodBoxIcon />,
                title: "Randy Rewards",
                desc: "Earn Randy Points on every order. Redeem for free food or Randy merch.",
              },
              {
                icon: <RandyProBadgeIcon />,
                title: "Randy Pro Exclusive",
                desc: "Priority support from our Randy-trained agents. They're very... supportive.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-8 rounded-3xl bg-white border border-orange-100 shadow-lg shadow-orange-100/50 hover:shadow-xl hover:shadow-orange-200/50 transition-all"
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <motion.div
                  className="mb-4 flex justify-center"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-zinc-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-600">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 text-center"
          >
            <motion.button
              className="px-10 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Randy Pro — ₱99/month (Randy&apos;s favorite number)
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl font-black text-center text-zinc-800 mb-4"
          >
            Why Go Randy?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-center text-zinc-600 mb-12 max-w-xl mx-auto"
          >
            We asked Randy. He said &quot;Because I&apos;m hungry.&quot; We added more reasons:
          </motion.p>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
          >
            {[
              "Randy-approved restaurants only (he's picky)",
              "Real-time Randy tracking (watch him scoot)",
              "Randy's Recipe of the Week (usually involves cheese)",
              "24/7 Randy support (he never sleeps, apparently)",
              "Randy's Sustainability Pledge (eco-friendly bags)",
              "Randy Referral: Get friends, get free food",
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50/80 border border-orange-100"
                whileHover={{ x: 8, backgroundColor: "rgba(255, 237, 213, 0.9)" }}
              >
                <motion.span
                  className="text-2xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, delay: i * 0.2 }}
                >
                  🎯
                </motion.span>
                <span className="font-medium text-zinc-700">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-r from-orange-500 to-amber-500">
        <motion.div
          className="max-w-3xl mx-auto text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Ready to get Randy?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Download the app. Order food. Become one with Randy.
          </p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.button
              variants={itemVariants}
              className="px-8 py-4 rounded-2xl bg-white text-orange-600 font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              App Store
            </motion.button>
            <motion.button
              variants={itemVariants}
              className="px-8 py-4 rounded-2xl bg-white text-orange-600 font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Google Play
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-zinc-900 text-zinc-400">
        <motion.div
          className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2">
            <RandyMascotIcon className="h-8 w-8" />
            <span className="font-bold text-white">FoodRandy</span>
          </div>
          <p className="text-sm text-center sm:text-right">
            © 2025 FoodRandy. &quot;Randy&quot; is a state of mind. And hunger. Mostly hunger.
          </p>
        </motion.div>
      </footer>
    </div>
  );
}
