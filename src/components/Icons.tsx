import React from 'react';
import {
  Sparkles,
  Sparkle,
  User,
  Smile,
  Eye,
  Scissors,
  Heart,
  MessageCircle,
  Droplet,
  Gift,
  Clock,
  MapPin,
  Shield,
  Phone,
  Instagram,
  Menu,
  X,
  Star,
  CheckCircle2,
  Check,
  Send,
  Map,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Award,
  Brush,
  Crown,
  Gem,
  Palette,
  Flower
} from 'lucide-react';

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Sparkle,
  User,
  Smile,
  Eye,
  Scissors,
  Heart,
  MessageCircle,
  Droplet,
  Gift,
  Clock,
  MapPin,
  Shield,
  Phone,
  Instagram,
  Menu,
  X,
  Star,
  CheckCircle2,
  Check,
  Send,
  Map,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Award,
  Brush,
  Crown,
  Gem,
  Palette,
  Flower
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const IconComponent = icons[name];
  if (!IconComponent) {
    return <Sparkles className={className} />; // safe fallback
  }
  return <IconComponent className={className} />;
}
