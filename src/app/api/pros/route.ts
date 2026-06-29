import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ProPlayer from '@/models/ProPlayer';
import PriceEntry from '@/models/PriceEntry';

export async function GET() {
  try {
    await dbConnect();

    const players = await ProPlayer.find({})
      .populate('setup.blade')
      .populate('setup.forehandRubber')
      .populate('setup.backhandRubber')
      .sort({ ranking: 1 })
      .lean();

    // Augment each player with aggregated total setup cost
    const playersWithCost = await Promise.all(
      players.map(async (player) => {
        const productIds = [
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (player.setup.blade as any)?._id,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (player.setup.forehandRubber as any)?._id,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (player.setup.backhandRubber as any)?._id,
        ].filter(Boolean);

        let totalCost = 0;
        for (const pid of productIds) {
          const prices = await PriceEntry.find({ productId: pid, inStock: true })
            .sort({ price: 1 })
            .limit(1)
            .lean();
          if (prices.length > 0) totalCost += prices[0].price;
        }

        return { ...player, totalSetupCost: totalCost };
      })
    );

    return NextResponse.json({ success: true, data: playersWithCost });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
