// Fernquay Music Hall's data: the resale terms file the hall publishes, and the price
// table and price check built on it. No page access, so the page, the site actions and
// the action bridge frame all use this one module.
import { Check, PriceTable, Terms } from "./facevalue.js";

/**
 * Loads the hall's published terms and answers price questions from them.
 */
export class HallData {
  /** The public terms file, next to the page. Other sites read the same file. */
  static TERMS_URL = new URL("../resale-terms.json", import.meta.url).href;

  /** The terms once loaded, so a page reads the file once. */
  static cached = null;

  /** When the cached terms were read; they are read again after a minute. */
  static cachedAt = 0;

  /**
   * :return: A promise of the parsed terms document.
   * :raises Error: When the file cannot be read or is not valid.
   */
  static async terms() {
    if (!HallData.cached || Date.now() - HallData.cachedAt > 60000) {
      const response = await fetch(HallData.TERMS_URL, { cache: "no-store" });
      if (!response.ok) throw new Error(`Could not read the terms file (HTTP ${response.status}).`);
      const doc = await response.json();
      const problems = Terms.problems(doc);
      if (problems.length) throw new Error("The terms file is not valid: " + problems.join("; "));
      HallData.cached = doc;
      HallData.cachedAt = Date.now();
    }
    return HallData.cached;
  }

  /**
   * :return: A promise of the events with prices, caps and the terms file's address.
   */
  static async state() {
    const terms = await HallData.terms();
    return {
      organizer: terms.publisher.name,
      currency: terms.currency,
      terms_updated: terms.updated,
      terms_file: HallData.TERMS_URL,
      note: "Made-up venue and events for a demo. Prices are face values set by the hall. This demo hall sells no tickets: it has no box office, no sales page and no seat availability.",
      events: PriceTable.events(terms),
    };
  }

  /**
   * :param listing: The listing fields Check.listing takes.
   * :return: A promise of the check result.
   */
  static async checkPrice(listing) {
    return Check.listing(await HallData.terms(), listing);
  }
}
