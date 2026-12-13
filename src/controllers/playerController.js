const prisma = require("../utils/prismaClient");
const { success } = require("../utils/response");
const { AppError } = require("../middlewares/errorHandler");

const include = { position: { select: { id: true, kode: true, nama: true } } };

const pickData = (body) => ({
  nama: body.nama.trim(),
  usia: body.usia,
  kaki: body.kaki,
  rating: body.rating,
  harga: body.harga,
  positionId: body.positionId,
});

const getAllPlayers = async (req, res, next) => {
  try {
    const players = await prisma.player.findMany({ include, orderBy: { id: "asc" } });
    success(res, players, "Daftar pemain berhasil diambil");
  } catch (err) {
    next(err);
  }
};

const getPlayerById = async (req, res, next) => {
  try {
    const player = await prisma.player.findUnique({
      where: { id: Number(req.params.id) },
      include,
    });
    if (!player) throw new AppError("Pemain tidak ditemukan", 404);
    success(res, player, "Detail pemain berhasil diambil");
  } catch (err) {
    next(err);
  }
};

const createPlayer = async (req, res, next) => {
  try {
    const player = await prisma.player.create({ data: pickData(req.body), include });
    success(res, player, "Pemain berhasil ditambahkan", 201);
  } catch (err) {
    next(err);
  }
};

const updatePlayer = async (req, res, next) => {
  try {
    const player = await prisma.player.update({
      where: { id: Number(req.params.id) },
      data: pickData(req.body),
      include,
    });
    success(res, player, "Pemain berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

const deletePlayer = async (req, res, next) => {
  try {
    await prisma.player.delete({ where: { id: Number(req.params.id) } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllPlayers, getPlayerById, createPlayer, updatePlayer, deletePlayer };