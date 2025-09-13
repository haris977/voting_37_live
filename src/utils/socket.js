async function broadcastPollResults(io, prisma, pollId) {
  const options = await prisma.pollOption.findMany({
    where: { pollId },
    select: {
      id: true,
      text: true,
      _count: { select: { votes: true } }
    }
  });

  const payload = options.map(opt => ({
    optionId: opt.id,
    text: opt.text,
    votes: opt._count.votes
  }));

  io.to(`poll:${pollId}`).emit('pollResults', { pollId, options: payload });
}

module.exports = { broadcastPollResults };
