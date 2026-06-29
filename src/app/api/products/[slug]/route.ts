import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import PriceEntry from '@/models/PriceEntry';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;

    const product = await Product.findOne({ slug }).lean();
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    const prices = await PriceEntry.find({ productId: product._id })
      .sort({ price: 1 })
      .lean();

    const lowestPrice = prices.length > 0 ? Math.min(...prices.map((p) => p.price)) : 0;
    const lowestPriceEntry = prices.find((p) => p.price === lowestPrice);

    return NextResponse.json({
      success: true,
      data: {
        ...product,
        prices,
        lowestPrice,
        lowestPriceStore: lowestPriceEntry?.storeName ?? '',
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
