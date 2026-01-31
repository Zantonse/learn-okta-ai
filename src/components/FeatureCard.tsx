import Link from "next/link";
import { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  icon?: ReactNode;
  color?: "blue" | "purple" | "green" | "orange";
}

const colorStyles = {
  blue: "from-blue-500 to-blue-600 group-hover:from-blue-600 group-hover:to-blue-700",
  purple: "from-purple-500 to-purple-600 group-hover:from-purple-600 group-hover:to-purple-700",
  green: "from-green-500 to-green-600 group-hover:from-green-600 group-hover:to-green-700",
  orange: "from-orange-500 to-orange-600 group-hover:from-orange-600 group-hover:to-orange-700",
};

export function FeatureCard({ title, description, href, icon, color = "blue" }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="group block p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-transparent hover:shadow-lg transition-all bg-white dark:bg-gray-900 hover:bg-gradient-to-br hover:from-gray-50 hover:to-white dark:hover:from-gray-800 dark:hover:to-gray-900"
    >
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${colorStyles[color]} mb-4 transition-all`}>
        {icon || (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
        {description}
      </p>
      <div className="mt-4 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400">
        Learn more
        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
