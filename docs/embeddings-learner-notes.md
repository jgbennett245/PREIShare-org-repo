# Embeddings learner notes (PREIshare)

## Plain-language definition
An embedding is a numerical representation of what a piece of text is about.
For PREIshare, we can create one from a buyer's search or a property's
description. It helps compare ideas, even when the query and listing use
different words; it is not the listing text or a plain-language summary.

## A small mental picture (not real model output)
Picture a made-up three-number map. Text about a peaceful lakeside cabin and
text about a quiet cottage beside a river might land near each other on that
map. A description of a busy city loft might land far away. Real embedding
vectors have many more dimensions, and their individual numbers are not labels
we can interpret by eye.

## PREIshare example
- **Buyer query:** “quiet cabin near water with good rental upside”
- **Listing A (close, worded differently):** “Secluded timber cottage overlooking a calm lake; popular with weekend guests seeking a peaceful getaway.”
- **Listing B (far):** “Open acreage used for growing hay and grazing cattle, with no dwelling on the land.”
- **Why A is closer than B:** Listing A describes a quiet place beside water and hints at visitor demand, although it does not repeat the query's exact phrasing; Listing B is about agricultural land and has no cabin or lodging.

## Generation vs storage (do not mix these up)
| Stage | What happens | Where |
| --- | --- | --- |
| Generation | Text goes into an embedding model/API; a number-list comes back | App/code side (later: TypeScript module) |
| Storage | That number-list is saved with the property row | Database (later: Supabase PostgreSQL + pgvector) |

When someone searches, the app will generate a vector for the query, then
compare it with vectors already saved for property descriptions. Generation
creates vectors; storage keeps them available for later comparison. The model
and vector dimensions must stay consistent, while the ranking method will be
chosen in Step 3.

## Misconceptions to watch for when reviewing agent code later
- A vector does not preserve the original sentence in a form a person can read.
- Different wording can still express a similar idea and produce nearby vectors.
- Vectors from one embedding model need a consistent number of dimensions.
- Creating a vector and saving it to the database are separate operations.
- A coordinate inside a vector is not, by itself, a human-readable relevance score.

## What I can explain to a teammate in 60 seconds
An embedding is a set of numbers that represents the meaning of text, such as a
property description or a buyer's search. If two pieces of text mean similar
things, their embeddings should be close, even if they use different words.
For example, a quiet lakeside cottage could fit a search for a peaceful cabin
near water and rental potential without repeating that exact phrase. We create
the vector first, then save it with the property so we can compare it with a
new search later. The numbers are useful for comparing meaning, but they are not
a readable summary or a relevance score on their own.

## Open questions before similarity ranking (Step 3)
- How do we turn “closeness” into an ordered list of properties?
- What happens if two different embedding models are mixed in one table?