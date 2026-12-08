import csv
from datetime import datetime
from decimal import Decimal, InvalidOperation
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from stocks.models import Stock, PriceHistory

ALIASES = {
    'date': ['date', 'published_date', 'business date', 'businessdate', 'trading date'],
    'open': ['open', 'open price', 'opening price'],
    'high': ['high', 'high price', 'max price'],
    'low': ['low', 'low price', 'min price'],
    'close': ['close', 'close price', 'closing price', 'ltp', 'last traded price'],
    'volume': ['volume', 'vol', 'traded_quantity', 'traded shares', 'total traded quantity', 'qty'],
}

DATE_FORMATS = ['%Y-%m-%d', '%Y/%m/%d', '%m/%d/%Y', '%d-%m-%Y']


def find_column(headers, key):
    for h in headers:
        if h.strip().lower() in ALIASES[key]:
            return h
    return None


def to_decimal(value):
    try:
        return Decimal(str(value).replace(',', '').strip())
    except (InvalidOperation, AttributeError):
        return None


def to_date(value):
    value = str(value).strip()
    for fmt in DATE_FORMATS:
        try:
            return datetime.strptime(value, fmt).date()
        except ValueError:
            continue
    return None


class Command(BaseCommand):
    help = 'Import price history from a CSV file or a folder of CSV files'

    def add_arguments(self, parser):
        parser.add_argument('path', help='CSV file or folder of CSV files')
        parser.add_argument('--symbol', help='Stock symbol (default: file name)')
        parser.add_argument('--name', default='', help='Company name')
        parser.add_argument('--sector', default='', help='Sector')

    def handle(self, *args, **opts):
        path = Path(opts['path'])
        if path.is_dir():
            files = sorted(path.glob('*.csv'))
        elif path.is_file():
            files = [path]
        else:
            raise CommandError(f'Path not found: {path}')

        for f in files:
            symbol = (opts['symbol'] or f.stem).upper()
            self.import_file(f, symbol, opts['name'], opts['sector'])

    def import_file(self, file, symbol, name, sector):
        with open(file, newline='', encoding='utf-8-sig') as fh:
            reader = csv.DictReader(fh)
            headers = reader.fieldnames or []
            cols = {k: find_column(headers, k) for k in ALIASES}

            if not cols['date'] or not cols['close']:
                self.stderr.write(self.style.ERROR(
                    f'{file.name}: need a date and a close column. Found: {headers}'))
                return

            stock, _ = Stock.objects.get_or_create(
                symbol=symbol, defaults={'name': name, 'sector': sector})

            rows, skipped = [], 0
            for r in reader:
                d = to_date(r[cols['date']])
                close = to_decimal(r[cols['close']])
                if d is None or close is None:
                    skipped += 1
                    continue
                vol = to_decimal(r[cols['volume']]) if cols['volume'] else None
                rows.append(PriceHistory(
                    stock=stock, date=d, close_price=close,
                    open_price=to_decimal(r[cols['open']]) if cols['open'] else None,
                    high_price=to_decimal(r[cols['high']]) if cols['high'] else None,
                    low_price=to_decimal(r[cols['low']]) if cols['low'] else None,
                    volume=int(vol) if vol is not None else 0,
                ))

            PriceHistory.objects.bulk_create(rows, ignore_conflicts=True)
            self.stdout.write(self.style.SUCCESS(
                f'{symbol}: {len(rows)} rows read, {skipped} skipped'))