# Database-notes
Notes pertaining to the database and its design

## Good practices
Based on [Database Naming Standards - Ovid](https://dev.to/ovid/database-naming-standards-2061)
- avoid ambiguity in column names, e.g. chose `celsius` over `temperature`
- when you have foreign key constraints, name (when possible) the columns on each side of the constraint identically. e.g. 
```SQL
SELECT *
  FROM some_table       s
  JOIN some_other_table o
    ON o.owner = s.person_id;
```
looks sane, but it is wrong. Consulting the table definition, you discover that `some_other_table.owner` has a foreign key constraint against `companies.company_id`. With identical names, the bug becomes immediately obvious without needing to consult the table definition:

```SQL
SELECT *
  FROM some_table       s
  JOIN some_other_table o
    ON o.company_id = s.person_id;
```

## Scaling relational databases
From - [What is NoSQL? - AWS](https://aws.amazon.com/nosql/):
> Performance is generally dependent on the disk subsystem. The optimization of queries, indexes, and table structure is often required to achieve peak performance.
n.b.: Redis might enable better performance, but we'll see that later

## Id generation
### Snowflake
-  Use [Snowflake](https://blog.x.com/engineering/en_us/a/2010/announcing-snowflake) like [Discord](https://discord.com/blog/how-discord-stores-trillions-of-messages) for ID generation ?<br>
=> too complex (it's a server), but we could take inspiration from their basic approach. From the original README.mkd (see [repo](https://github.com/twitter-archive/snowflake/)):
```md
* id is composed of:
  * time - 41 bits (millisecond precision w/ a custom epoch gives us 69 years)
  * configured machine id - 10 bits - gives us up to 1024 machines
  * sequence number - 12 bits - rolls over every 4096 per machine (with protection to avoid rollover in the same ms)
```
- Can use the id from authentication (see with coffor)

## References
- [How Discord stores Billions of Messages - Discord](https://discord.com/blog/how-discord-stores-billions-of-messages)
- [What’s the Difference Between MongoDB and PostgreSQL? - AWS](https://aws.amazon.com/compare/the-difference-between-mongodb-and-postgresql/)
- [What is NoSQL? - AWS](https://aws.amazon.com/nosql/)