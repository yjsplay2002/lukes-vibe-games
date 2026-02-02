import { Metadata } from 'next';
import { Game } from './_components/Game';

export const metadata: Metadata = {
  title: "Code Empire - Lucas's Vibe Games",
  description: 'Build your tech startup into a global empire! A chill idle clicker game.',
};

export default function CodeEmpirePage() {
  return <Game />;
}
